
// import type { CodegenConfig } from '@graphql-codegen/cli';

// const config: CodegenConfig = {
//   overwrite: true,
//   schema: "../../../canmore-api/src/schema.gql",
//   documents: "src/graphql",
//   generates: {
//     "src/gql/": {
//       preset: "client",
//       plugins: []
//     }
//   }
// };

// export default config;
import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: "../../../canmore-api/src/schema.gql",
  documents: "src/graphql/**/*.graphql",    // all .graphql files in graphql folder
  generates: {
    "src/graphql/generated.tsx": {         // single output file
      plugins: [
        "typescript",
        "typescript-operations",
        "typescript-react-apollo"
      ],
      config: {
        withHooks: true,
        withHOC: false,
        withComponent: false
      }
    }
  }
};

export default config;
