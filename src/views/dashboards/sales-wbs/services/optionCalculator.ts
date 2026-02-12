export interface FormulaContext {
  [featureName: string]: {
    code: string | null;
    value: string | null;
    engval: number | null;
    [key: string]: any;
  };
}

export class OptionCalculator {
  static buildContext(
    options: any[],
    productCode?: string,
    productVersionGroupCode?: string
  ): FormulaContext {
    const context: FormulaContext = {};

    options.forEach((feature) => {
      const selectedOption = feature.options.find(
        (opt: any) => opt.optionId === feature.selectedOptionId
      );

      if (selectedOption) {
        const attributes = this.parseAttributes(
          selectedOption.optionAttributes
        );

        context[feature.featureName] = {
          code: selectedOption.optionCode || null,
          value: selectedOption.optionDescription || null,
          engval: selectedOption.optionEngValueDef || null,

          fintype: attributes.FinishType || null,
          woodtype: attributes.MaterialType || null, // FO.Wood Type
          matchingpaperavailable: attributes.MatchingPaperAvailable || null,

          ...attributes,
        };
      } else {
        context[feature.featureName] = {
          code: null,
          value: null,
          engval: null,
          fintype: null,
          woodtype: null,
          matchingpaperavailable: null,
        };
      }
    });

    if (productCode) {
      context["ProductCode"] = {
        code: productCode,
        value: productCode,
        engval: null,
      };
    }

    if (productVersionGroupCode) {
      context["ProductVersionGroupCode"] = {
        code: productVersionGroupCode,
        value: productVersionGroupCode,
        engval: null,
      };
    }

    return context;
  }

  static evaluate(formula: string, context: FormulaContext): string | null {
    if (!formula) return null;

    try {
      let processedFormula = this.preprocessFormula(formula);

      const { cleanFormula, localVars } = this.extractLocalVariables(
        processedFormula,
        context
      );

      const extendedContext = { ...context };

      Object.entries(localVars).forEach(([varName, varValue]) => {
        extendedContext[varName] = {
          code: varValue,
          value: varValue,
          engval: null,
        };
      });

      const replacedFormula = this.replaceVariables(
        cleanFormula,
        extendedContext
      );

      return this.evaluateExpression(replacedFormula, extendedContext);
    } catch (error) {
      return null;
    }
  }

  private static preprocessFormula(formula: string): string {
    let processed = formula;

    processed = processed.replace(/^\/\/.*$/gm, "");
    processed = processed.replace(/\/\*[\s\S]*?\*\//g, "");

    processed = processed.replace(
      /\[([A-Z\s]+)\.FO\.([A-Z_\s]+)\]/gi,
      (match, featureName, property) => {
        const normalizedProp = property
          .toLowerCase()
          .replace(/\s+/g, "")
          .replace(/_/g, "");

        return `[${featureName}.${normalizedProp}]`;
      }
    );

    return processed;
  }

  private static extractLocalVariables(
    formula: string,
    context: FormulaContext
  ): { cleanFormula: string; localVars: Record<string, any> } {
    const localVars: Record<string, any> = {};
    let cleanFormula = formula;

    cleanFormula = cleanFormula.replace(/var\s+[^;]+;\s*/gi, "");

    const assignmentPattern = /([A-Z]+)\s*:=\s*\[([^\]]+)\]\s*;/gi;
    let match;

    const assignments: string[] = [];

    while ((match = assignmentPattern.exec(formula)) !== null) {
      const [fullMatch, varName, expression] = match;
      assignments.push(fullMatch);

      const value = this.evaluateVariableExpression(expression, context);
      localVars[varName] = value;
    }

    assignments.forEach((assignment) => {
      cleanFormula = cleanFormula.replace(assignment, "");
    });

    return { cleanFormula, localVars };
  }

  private static evaluateVariableExpression(
    expression: string,
    context: FormulaContext
  ): string {
    const match = expression.match(
      /([A-Z\s_]+)\.([a-zA-Z]+)(?:,\s*'([^']*)')?/
    );

    if (!match) return "N/A";

    const [, featureName, property, defaultValue] = match;
    const trimmedFeatureName = featureName.trim();
    const feature = context[trimmedFeatureName];

    if (!feature) {
      return defaultValue || "N/A";
    }

    const propKey = property.toLowerCase().replace(/\s+/g, "");
    const value = feature[propKey];

    if (value === undefined || value === null) {
      return defaultValue || "N/A";
    }

    return String(value);
  }

  private static replaceVariables(
    formula: string,
    context: FormulaContext
  ): string {
    let processed = formula;

    const featurePattern =
      /\[([A-Z0-9\s_]+)\.([a-zA-Z0-9\s_]+)(?:,\s*'([^']*)')?\]/g;

    processed = processed.replace(
      featurePattern,
      (match, featureName, property, defaultValue) => {
        const trimmedFeatureName = featureName.trim();
        const trimmedProperty = property.trim();

        const feature = context[trimmedFeatureName];

        if (!feature) {
          const possibleNames = [
            trimmedFeatureName,
            trimmedFeatureName.replace(/\s+/g, "_"),
            trimmedFeatureName.replace(/\s+/g, ""),
          ];

          for (const name of possibleNames) {
            if (context[name]) {
              const propKey = trimmedProperty.toLowerCase().replace(/\s+/g, "");
              const value = context[name][propKey];

              if (value !== undefined && value !== null) {
                return typeof value === "string" ? `'${value}'` : String(value);
              }
            }
          }

          return defaultValue ? `'${defaultValue}'` : "'null'";
        }

        const propKey = trimmedProperty.toLowerCase().replace(/\s+/g, "");
        let value = feature[propKey];

        if (value === undefined || value === null) {
          return defaultValue ? `'${defaultValue}'` : "'null'";
        }

        return typeof value === "string" ? `'${value}'` : String(value);
      }
    );

    const featureAliases: Record<string, string> = {
      "DOOR OPT": "DOOR OPTION",
      "SPECIES TRIM": "SPECIES",
    };

    Object.entries(featureAliases).forEach(([alias, realName]) => {
      const aliasPattern = new RegExp(`\\[${alias}\\.`, "g");
      processed = processed.replace(aliasPattern, `[${realName}.`);
    });

    processed = processed.replace(/\[ProductCode\]/g, () => {
      const productCode =
        context["ProductCode"]?.code || context["ProductCode"]?.value;
      return productCode ? `'${productCode}'` : "'null'";
    });

    processed = processed.replace(/\[ProductVersionGroupCode\]/g, () => {
      const versionGroupCode =
        context["ProductVersionGroupCode"]?.code ||
        context["ProductVersionGroupCode"]?.value;
      return versionGroupCode ? `'${versionGroupCode}'` : "'null'";
    });

    Object.entries(context).forEach(([key, feature]) => {
      if (/^[A-Z]{1,3}$/.test(key)) {
        const value = feature.code || feature.value;
        if (value) {
          const regex = new RegExp(`\\b${key}\\b(?![A-Z])`, "g");
          processed = processed.replace(regex, `'${value}'`);
        }
      }
    });

    return processed;
  }

  private static evaluateExpression(
    formula: string,
    context: FormulaContext
  ): string | null {
    const lines = formula
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l && !l.startsWith("//"));

    for (const line of lines) {
      // if ... then Result := ...
      const ifMatch = line.match(/^if\s+(.+?)\s+then\s+Result\s*:=\s*(.+)/i);
      if (ifMatch) {
        const [, condition, value] = ifMatch;
        if (this.evaluateCondition(condition)) {
          return this.extractValue(value, context);
        }
        continue;
      }

      // else if ... then Result := ...
      const elseIfMatch = line.match(
        /^else\s+if\s+(.+?)\s+then\s+Result\s*:=\s*(.+)/i
      );
      if (elseIfMatch) {
        const [, condition, value] = elseIfMatch;
        if (this.evaluateCondition(condition)) {
          return this.extractValue(value, context);
        }
        continue;
      }

      // else Result := ...
      const elseMatch = line.match(/^else\s+Result\s*:=\s*(.+)/i);
      if (elseMatch) {
        return this.extractValue(elseMatch[1], context);
      }

      // Result := ...
      const directMatch = line.match(/^Result\s*:=\s*(.+)/i);
      if (directMatch && !line.toLowerCase().includes("if")) {
        return this.extractValue(directMatch[1], context);
      }
    }

    return null;
  }

  private static extractValue(
    expression: string,
    context: FormulaContext
  ): string | null {
    expression = expression.trim();

    if (expression.startsWith("(") && expression.endsWith(")")) {
      expression = expression.slice(1, -1).trim();
    }

    const literalMatch = expression.match(/^'([^']*)'$/);
    if (literalMatch) {
      return literalMatch[1];
    }

    if (expression.includes("+")) {
      return this.evaluateConcatenation(expression);
    }

    return expression.replace(/'/g, "");
  }

  private static evaluateCondition(condition: string): boolean {
    try {
      let processed = condition.trim();

      while (processed.startsWith("(") && processed.endsWith(")")) {
        let depth = 0;
        let canRemove = true;

        for (let i = 0; i < processed.length; i++) {
          if (processed[i] === "(") depth++;
          if (processed[i] === ")") depth--;

          if (depth === 0 && i < processed.length - 1) {
            canRemove = false;
            break;
          }
        }

        if (canRemove) {
          processed = processed.slice(1, -1).trim();
        } else {
          break;
        }
      }

      const unreplacedVars = processed.match(/\[([^\]]+)\]/g);
      if (unreplacedVars) {
        return false;
      }

      processed = processed.replace(
        /CompareRE\s*\(\s*'([^']+)'\s*,\s*'([^']+)'\s*\)/gi,
        (match, variable, pattern) => {
          try {
            const regex = new RegExp(pattern, "i");
            const result = regex.test(variable);
            return String(result);
          } catch (error) {
            return "false";
          }
        }
      );

      processed = processed.replace(
        /Comparere\s*\(\s*'([^']+)'\s*,\s*'([^']+)'\s*\)/gi,
        (match, variable, pattern) => {
          try {
            const regex = new RegExp(pattern, "i");
            const result = regex.test(variable);
            return String(result);
          } catch (error) {
            return "false";
          }
        }
      );

      processed = processed.replace(/\band\b/gi, " && ");
      processed = processed.replace(/\bor\b/gi, " || ");

      processed = processed.replace(/\s<>\s/g, " !== ");
      processed = processed.replace(/\s<=\s/g, " <= ");
      processed = processed.replace(/\s>=\s/g, " >= ");
      processed = processed.replace(/\s<\s/g, " < ");
      processed = processed.replace(/\s>\s/g, " > ");
      processed = processed.replace(/\s=\s/g, " === ");

      if (processed.includes("undefined")) {
        return false;
      }

      processed = processed.replace(/'null'/g, "null");

      const evalFn = new Function(`"use strict"; return (${processed})`);
      return !!evalFn();
    } catch (error) {
      return false;
    }
  }

  private static evaluateConcatenation(expression: string): string {
    const parts = expression.split("+").map((p) => p.trim());
    return parts.map((part) => part.replace(/^'|'$/g, "")).join("");
  }

  static parseAttributes(xmlString: string | null): Record<string, string> {
    if (!xmlString) return {};

    const attributes: Record<string, string> = {};
    const regex = /<cpv\s+cpID="(\d+)"\s+cpValue="([^"]*)"\s*(?:[^>]*)?\s*\/>/g;
    let match;

    while ((match = regex.exec(xmlString)) !== null) {
      const cpID = match[1];
      const cpValue = match[2];

      const cpIDMap: Record<string, string> = {
        "5242": "MatchingPaperAvailable",
        "5011": "FinishType",
        "5213": "WoodSpecies",
        "5161": "DoorFrame",
        "5146": "PanelType",
        "5003": "Species",
        "5114": "FinishCode",
        "5143": "LineCode",
        "5148": "FinInterior",
        "5147": "Glazing",
        "5180": "FinishOption",
        "5160": "DrawerGuide",
        "5162": "DrawerOption",
        "5141": "DoorStyle",
        "5274": "DoorStyleActual",
        "5279": "MaterialType",
        "5234": "HeightCode",
        "5235": "WidthCode",
        "5164": "DepthCode",
      };

      const key = cpIDMap[cpID] || `cpID_${cpID}`;
      attributes[key] = cpValue;
    }

    return attributes;
  }

  static isOptionHidden(
    mxIDHideIf: number | null,
    moIDHideIf: number | null,
    context: FormulaContext
  ): boolean {
    return false;
  }
}
