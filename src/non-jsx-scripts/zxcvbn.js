
import { ZxcvbnFactory } from "@zxcvbn-ts/core";

import * as common from "@zxcvbn-ts/language-common";
import * as english from "@zxcvbn-ts/language-en";
import * as german from "@zxcvbn-ts/language-de";

const options = {
    translations: english.translations,

    dictionary: {
        ...common.dictionary,
        ...english.dictionary,
        ...german.dictionary
    },

    graphs: common.adjacencyGraphs,

    useLevenshteinDistance: true
};

export const zxcvbn = new ZxcvbnFactory(options);
