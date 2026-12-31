//

import HtmlWebpackPlugin from "html-webpack-plugin";
import MinimizerPlugin from "minimizer-webpack-plugin";
import {fromEnv, fromFile, injectEnv} from "multi-env-injector";
import path from "path";
import {pathToFileURL} from "url";
import {EnvironmentPlugin} from "webpack";


injectEnv([{
  kind: "dotenv",
  path: path.join(__dirname, "variable.env")
}, {
  kind: "keepass",
  group: "FenneseOnline",
  path: fromEnv("VAULT_DATABASE_PATH"),
  password: fromFile(fromEnv("VAULT_SECRET_PATH"))
}]);

const PUBLIC_PATH = process.env["PUBLIC_PATH"] || "/";

const config = {
  entry: ["./source/index.tsx"],
  output: {
    path: path.join(__dirname, "dist"),
    publicPath: PUBLIC_PATH,
    filename: "./bundle.js",
    chunkFilename: "./chunk-[name].js"
  },
  devtool: "source-map",
  stats: "errors-only",
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
          loader: "ts-loader"
        }
      },
      {
        test: /\.scss$/,
        exclude: /node_modules/,
        use: [
          {
            loader: "style-loader"
          },
          {
            loader: "css-loader",
            options: {modules: {localIdentName: "[name]_[local]_[hash:base64:5]"}, url: {filter: (url: string) => url.startsWith("/source/")}}
          },
          {
            loader: "./loader/convert-unit.ts"
          },
          {
            loader: "sass-loader",
            options: {
              api: "modern",
              sassOptions: {
                importers: [{findFileUrl: (url: string) => (url.startsWith("/source/")) ? pathToFileURL(path.join(__dirname, url)) : null}]
              }
            }
          }
        ]
      },
      {
        test: /\.yml$/,
        use: [
          {
            loader: "json-loader"
          },
          {
            loader: "yaml-flat-loader"
          }
        ]
      },
      {
        test: /\.woff2$/,
        type: "asset/resource",
        generator: {filename: "font/[name]-[contenthash:8][ext]"}
      },
      {
        test: /\.css$/,
        use: [
          {
            loader: "style-loader"
          },
          {
            loader: "css-loader"
          }
        ]
      }
    ]
  },
  resolve: {
    extensions: [".tsx", ".ts", ".jsx", ".js", ".scss", ".css", ".yml"],
    alias: {
      "/source": path.resolve(__dirname, "source"),
      "react": path.resolve(__dirname, "node_modules/react"),
      "react-dom": path.resolve(__dirname, "node_modules/react-dom")
    }
  },
  optimization: {
    minimizer: [new MinimizerPlugin({minify: MinimizerPlugin.terserMinify})]
  },
  devServer: {
    port: 3000,
    historyApiFallback: true,
    static: [
      {directory: path.join(__dirname, "dist")},
      {directory: path.join(__dirname, "file"), publicPath: "/file"}
    ]
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./source/public/index.html",
      title: "Fennese Online"
    }),
    new EnvironmentPlugin({
      "npm_package_version": "",
      "PUBLIC_PATH": PUBLIC_PATH,
      "RECAPTCHA_KEY": "",
      "AWS_STORAGE_BUCKET": "",
      "ANALYTICS_ID": "",
      "DICTIONARY_URL": ""
    })
  ]
};

export default config;
