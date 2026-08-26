import StyleDictionary from "style-dictionary";

const tokenType = (token) => token.$type || token.type;
const tokenValue = (token) => token.$value ?? token.value;
const tokenCssVar = (token) => `var(--${token.name})`;

const shadowValue = (value) =>
  value
    .map(({ color, offsetX, offsetY, blur, spread }) =>
      [offsetX, offsetY, blur, spread, color].filter(Boolean).join(" ")
    )
    .join(", ");

const cssValue = (token) => {
  const value = tokenValue(token);
  if (Array.isArray(value) && tokenType(token) === "shadow") {
    return shadowValue(value);
  }

  return value;
};

const objectEntries = (entries, indentation = 8) => {
  const spaces = " ".repeat(indentation);
  return entries.map(([key, value]) => `${spaces}"${key}": ${value}`).join(",\n");
};

const tailwindColorAliases = [["brand-primary", "color-brand-blue"]];

StyleDictionary.registerFormat({
  name: "tokens/css-variables",
  format: ({ dictionary }) => {
    const variables = dictionary.allTokens
      .filter((token) => tokenType(token) !== "typography")
      .map((token) => `  --${token.name}: ${cssValue(token)};`)
      .join("\n");

    return `/**
 * Do not edit directly, this file was auto-generated.
 */

:root {
${variables}
}
`;
  }
});

StyleDictionary.registerFormat({
  name: "tailwind/config",
  format: ({ dictionary }) => {
    const byType = (type) => dictionary.allTokens.filter((token) => tokenType(token) === type);
    const byPath = (predicate) => dictionary.allTokens.filter(predicate);

    const colors = [
      ...tailwindColorAliases.map(([key, cssVariable]) => [key, `"var(--${cssVariable})"`]),
      ...byType("color").map((token) => [token.name, `"${tokenCssVar(token)}"`])
    ];
    const borderRadius = byPath(
      (token) => tokenType(token) === "dimension" && token.path[0] === "Corner"
    ).map((token) => [token.name, `"${tokenCssVar(token)}"`]);
    const fontFamily = byPath(
      (token) => tokenType(token) === "fontFamily" && token.path.at(-1) === "Font"
    ).map((token) => [token.name.replace(/-font$/, ""), `"${tokenCssVar(token)}"`]);
    const fontWeight = byType("fontWeight").map((token) => [token.name, `"${tokenCssVar(token)}"`]);
    const lineHeight = byPath(
      (token) => tokenType(token) === "dimension" && token.path.at(-1) === "Line Height"
    ).map((token) => [token.name, `"${tokenCssVar(token)}"`]);
    const letterSpacing = byPath(
      (token) => tokenType(token) === "dimension" && token.path.at(-1) === "Tracking"
    ).map((token) => [token.name, `"${tokenCssVar(token)}"`]);
    const boxShadow = byType("shadow").map((token) => [token.name, `"${tokenCssVar(token)}"`]);
    const typography = byType("typography").map((token) => [
      token.name,
      `[
          "var(--${token.name.replace(/^m3-/, "static-")}-size)",
          {
            lineHeight: "var(--${token.name.replace(/^m3-/, "static-")}-line-height)",
            letterSpacing: "var(--${token.name.replace(/^m3-/, "static-")}-tracking)",
            fontWeight: "var(--${token.name.replace(/^m3-/, "static-")}-weight)"
          }
        ]`
    ]);

    return `/**
 * Do not edit directly, this file was auto-generated.
 */

export default {
  theme: {
    extend: {
      colors: {
${objectEntries(colors)}
      },
      borderRadius: {
${objectEntries(borderRadius)}
      },
      fontFamily: {
${objectEntries(fontFamily)}
      },
      fontSize: {
${objectEntries(typography)}
      },
      fontWeight: {
${objectEntries(fontWeight)}
      },
      lineHeight: {
${objectEntries(lineHeight)}
      },
      letterSpacing: {
${objectEntries(letterSpacing)}
      },
      boxShadow: {
${objectEntries(boxShadow)}
      }
    }
  }
};
`;
  }
});

export default {
  source: ["tokens.json"],
  platforms: {
    css: {
      transforms: ["name/kebab"],
      buildPath: "src/styles/",
      files: [
        {
          destination: "tokens.css",
          format: "tokens/css-variables"
        }
      ]
    },
    tailwind: {
      transforms: ["name/kebab"],
      buildPath: "./",
      files: [
        {
          destination: "tailwind.config.js",
          format: "tailwind/config"
        }
      ]
    }
  }
};
