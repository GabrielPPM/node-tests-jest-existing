module.exports = {
	env: {
		browser: true,
		es2021: true,
	},
	extends: ["airbnb-base"],
	parserOptions: {
		ecmaVersion: "latest",
		sourceType: "module",
	},
	rules: {
		"import/extensions": 0,
		"prefer-destructuring": 0,
		"no-underscore-dangle": 0,
		"quotes": "double",
		"indent": [
			"error",
			"tab",
			{
				SwitchCase: 1,
			},
		],
		"no-mixed-spaces-and-tabs": "error",
		"no-tabs": "off",
		"object-curly-spacing": "off",
	},
	overrides: [
		{
			files: ["*.test.js"],
			env: {
				jest: true,
			},
		},
	],
};
