# qwen-code-action

## Overview

`qwen-code-action` is a GitHub Action that integrates [Qwen Code] into your development workflow. It acts both as an autonomous agent for critical routine coding tasks, and an on-demand collaborator you can quickly delegate work to.

Use it to perform GitHub pull request reviews, triage issues, perform code analysis and modification, and more using [Qwen Code] conversationally (e.g., `@qwencoder fix this issue`) directly inside your GitHub repositories.

- [qwen-code-action](#qwen-code-action)
  - [Overview](#overview)
  - [Features](#features)
  - [Quick Start](#quick-start)
    - [1. Get a Qwen API Key](#1-get-a-qwen-api-key)
    - [2. Add it as a GitHub Secret](#2-add-it-as-a-github-secret)
    - [3. Update your .gitignore](#3-update-your-gitignore)
    - [4. Choose a Workflow](#4-choose-a-workflow)
    - [5. Try it out](#5-try-it-out)
  - [Workflows](#workflows)
    - [Qwen Code Dispatch](#qwen-code-dispatch)
    - [Issue Triage](#issue-triage)
    - [Pull Request Review](#pull-request-review)
    - [Qwen Code Assistant](#qwen-code-assistant)
  - [Configuration](#configuration)
    - [Inputs](#inputs)
    - [Outputs](#outputs)
    - [Repository Variables](#repository-variables)
    - [Secrets](#secrets)
  - [Authentication](#authentication)
    - [GitHub Authentication](#github-authentication)
  - [Extensions](#extensions)
  - [Best Practices](#best-practices)
  - [Customization](#customization)
  - [Contributing](#contributing)

## Features

- **Automation**: Trigger workflows based on events (e.g. issue opening) or schedules (e.g. nightly).
- **On-demand Collaboration**: Trigger workflows in issue and pull request
  comments by mentioning the [Qwen Code] (e.g., `@qwencoder /review`).
- **Extensible with Tools**: Leverage [Qwen Code] models' tool-calling capabilities to
  interact with other CLIs like the [GitHub CLI] (`gh`).
- **Customizable**: Use a `QWEN.md` file in your repository to provide
  project-specific instructions and context to [Qwen Code].

## Quick Start

Get started with Qwen Code in your repository in just a few minutes:

### 1. Get a Qwen API Key

Obtain your API key from [DashScope] (Alibaba Cloud's AI platform)

### 2. Add it as a GitHub Secret

Store your API key as a secret named `QWEN_API_KEY` in your repository:

- Go to your repository's **Settings > Secrets and variables > Actions**
- Click **New repository secret**
- Name: `QWEN_API_KEY`, Value: your API key

### 3. Update your .gitignore

Add the following entries to your `.gitignore` file:

```gitignore
# qwen-code settings
.qwen/

# GitHub App credentials
gha-creds-*.json
```

### 4. Choose a Workflow

You have two options to set up a workflow:

**Option A: Use setup command (Recommended)**

1. Start the Qwen Code in your terminal:

   ```shell
   qwen
   ```

2. In Qwen Code in your terminal, type:

   ```
   /setup-github
   ```

**Option B: Manually copy workflows**

1. Copy the pre-built workflows from the [`examples/workflows`](./examples/workflows) directory to your repository's `.github/workflows` directory. Note: the `qwen-dispatch.yml` workflow must also be copied, which triggers the workflows to run.

### 5. Try it out

**Pull Request Review:**

- Open a pull request in your repository and wait for automatic review
- Comment `@qwencoder /review` on an existing pull request to manually trigger a review

**Issue Triage:**

- Open an issue and wait for automatic triage
- Comment `@qwencoder /triage` on existing issues to manually trigger triaging

**General AI Assistance:**

- In any issue or pull request, mention `@qwencoder` followed by your request
- Examples:
  - `@qwencoder explain this code change`
  - `@qwencoder suggest improvements for this function`
  - `@qwencoder help me debug this error`
  - `@qwencoder write unit tests for this component`

## Workflows

This action provides several pre-built workflows for different use cases. Each workflow is designed to be copied into your repository's `.github/workflows` directory and customized as needed.

### Qwen Code Dispatch

This workflow acts as a central dispatcher for Qwen Code, routing requests to
the appropriate workflow based on the triggering event and the command provided
in the comment. For a detailed guide on how to set up the dispatch workflow, go
to the
[Qwen Code Dispatch workflow documentation](./examples/workflows/qwen-dispatch).

### Issue Triage

This action can be used to triage GitHub Issues automatically or on a schedule.
For a detailed guide on how to set up the issue triage system, go to the
[GitHub Issue Triage workflow documentation](./examples/workflows/issue-triage).

### Pull Request Review

This action can be used to automatically review pull requests when they are
opened. For a detailed guide on how to set up the pull request review system,
go to the [GitHub PR Review workflow documentation](./examples/workflows/pr-review).

### Qwen Code Assistant

This type of action can be used to invoke a general-purpose, conversational Qwen Code
AI assistant within the pull requests and issues to perform a wide range of
tasks. For a detailed guide on how to set up the general-purpose Qwen Code workflow,
go to the [Qwen Code Assistant workflow documentation](./examples/workflows/qwen-assistant).

## Configuration

### Inputs

<!-- BEGIN_AUTOGEN_INPUTS -->

- <a name="__input_qwen_api_key"></a><a href="#user-content-__input_qwen_api_key"><code>qwen_api_key</code></a>: _(Optional)_ The API key for the Qwen API.

- <a name="__input_qwen_version"></a><a href="#user-content-__input_qwen_version"><code>qwen_version</code></a>: _(Optional, default: `latest`)_ The version of the Qwen Code to install. Can be "latest", "preview", "nightly", a specific version number, or a git branch, tag, or commit. For more information, see [Qwen Code releases](https://github.com/QwenLM/qwen-code/releases).

- <a name="__input_qwen_debug"></a><a href="#user-content-__input_qwen_debug"><code>qwen_debug</code></a>: _(Optional)_ Enable debug logging and output streaming.

- <a name="__input_qwen_model"></a><a href="#user-content-__input_qwen_model"><code>qwen_model</code></a>: _(Optional)_ The model to use with Qwen Code.

- <a name="__input_prompt"></a><a href="#user-content-__input_prompt"><code>prompt</code></a>: _(Optional, default: `You are a helpful assistant.`)_ A string passed to the Qwen Code's [`--prompt` argument](https://qwenlm.github.io/qwen-code-docs/en/users/features/headless/#direct-prompts).

- <a name="__input_settings"></a><a href="#user-content-__input_settings"><code>settings</code></a>: _(Optional)_ A JSON string written to `.qwen/settings.json` to configure the CLI's _project_ settings.
    For more details, see the documentation on [settings files](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/settings/).

- <a name="__input_use_qwen_code_assist"></a><a href="#user-content-__input_use_qwen_code_assist"><code>use_qwen_code_assist</code></a>: _(Optional, default: `false`)_ Whether to use Code Assist for Qwen Code model access instead of the default Qwen Code API key.
    For more information, see the [Qwen Code documentation](https://qwenlm.github.io/qwen-code-docs/en/users/overview/).

- <a name="__input_use_vertex_ai"></a><a href="#user-content-__input_use_vertex_ai"><code>use_vertex_ai</code></a>: _(Optional, default: `false`)_ Whether to use Vertex AI for Qwen Code model access instead of the default Qwen Code API key.
    For more information, see the [Qwen Code documentation](https://qwenlm.github.io/qwen-code-docs/en/users/overview/).

- <a name="__input_extensions"></a><a href="#user-content-__input_extensions"><code>extensions</code></a>: _(Optional)_ A list of Qwen Code extensions to install.

- <a name="__input_upload_artifacts"></a><a href="#user-content-__input_upload_artifacts"><code>upload_artifacts</code></a>: _(Optional, default: `false`)_ Whether to upload artifacts to the github action.

- <a name="__input_approval_mode"></a><a href="#user-content-__input_approval_mode"><code>approval_mode</code></a>: _(Optional, default: `yolo`)_ Tool approval mode passed to the Qwen Code `--approval-mode` flag. `yolo` auto-approves every tool call; workflows that process untrusted input (issues, pull requests, comments) should use `default`, where tool calls that are not read-only or explicitly allowed are denied. See [Best Practices](./docs/best-practices.md#untrusted-input-and-tool-approval).

- <a name="__input_extra_args"></a><a href="#user-content-__input_extra_args"><code>extra_args</code></a>: _(Optional)_ Additional CLI arguments appended to the qwen invocation. `${VAR}` references are expanded from the step environment and the result is word-split into flags. Caller-controlled only — never derive this from untrusted event content. Use for flags such as `--mcp-config`, whose servers are caller-supplied and bypass the workspace MCP approval gate.

- <a name="__input_untrusted_input"></a><a href="#user-content-__input_untrusted_input"><code>untrusted_input</code></a>: _(Optional, default: `false`)_ Run review or invoke in Docker with a private network. Requires `approval_mode: default` and a GitHub token for the MCP sidecar.

- <a name="__input_github_token"></a><a href="#user-content-__input_github_token"><code>github_token</code></a>: _(Optional)_ GitHub token for the isolated MCP sidecar. The agent container never receives it.

- <a name="__input_issue_fixer_token"></a><a href="#user-content-__input_issue_fixer_token"><code>issue_fixer_token</code></a>: _(Optional)_ Grants the CLI GitHub write access in the trusted `qwen-issue-fixer` workflow. Only supply this token for trusted issues in non-isolated `yolo` mode.

- <a name="__input_preserve_workspace_config"></a><a href="#user-content-__input_preserve_workspace_config"><code>preserve_workspace_config</code></a>: _(Optional, default: `false`)_ Preserve checked-out `.qwen` settings, custom commands, skills, and `.mcp.json` / `.env` files. Opt in only for trusted base-branch workspaces whose configuration you intend the agent to load. By default those files are cleared so the caller's `settings` input is the sole project configuration.

- <a name="__input_use_pnpm"></a><a href="#user-content-__input_use_pnpm"><code>use_pnpm</code></a>: _(Optional, default: `false`)_ Whether or not to use pnpm instead of npm to install qwen-code-cli

- <a name="__input_workflow_name"></a><a href="#user-content-__input_workflow_name"><code>workflow_name</code></a>: _(Optional, default: `${{ github.workflow }}`)_ The GitHub workflow name, used for telemetry purposes.

<!-- END_AUTOGEN_INPUTS -->

### Outputs

<!-- BEGIN_AUTOGEN_OUTPUTS -->

- <a name="__output_summary"></a><a href="#user-content-__output_summary"><code>summary</code></a>: The summarized output from the Qwen Code execution.

- <a name="__output_error"></a><a href="#user-content-__output_error"><code>error</code></a>: The error output from the Qwen Code execution, if any.

<!-- END_AUTOGEN_OUTPUTS -->

### Repository Variables

We recommend setting the following values as repository variables so they can be reused across all workflows. Alternatively, you can set them inline as action inputs in individual workflows or to override repository-level values.

| Name                        | Description                                            | Type     | Required | When Required             |
| --------------------------- | ------------------------------------------------------ | -------- | -------- | ------------------------- |
| `DEBUG`                     | Enables debug logging for the Qwen Code.              | Variable | No       | Never                     |
| `QWEN_CLI_VERSION`        | Controls which version of the Qwen Code is installed. | Variable | No       | Pinning the CLI version   |
| `APP_ID`                    | GitHub App ID for custom authentication.               | Variable | No       | Using a custom GitHub App |

To add a repository variable:

1. Go to your repository's **Settings > Secrets and variables > Actions > New variable**.
2. Enter the variable name and value.
3. Save.

For details about repository variables, refer to the [GitHub documentation on variables][variables].

### Secrets

You can set the following secrets in your repository:

| Name              | Description                                   | Required | When Required                         |
| ----------------- | --------------------------------------------- | -------- | ------------------------------------- |
| `QWEN_API_KEY`  | Your Qwen API key from DashScope.    | Yes      | Required for all workflows that call Qwen. |
| `APP_PRIVATE_KEY` | Private key for your GitHub App (PEM format). | No       | Using a custom GitHub App.            |

To add a secret:

1. Go to your repository's **Settings > Secrets and variables >Actions > New repository secret**.
2. Enter the secret name and value.
3. Save.

For more information, refer to the
[official GitHub documentation on creating and using encrypted secrets][secrets].

## Authentication

This action requires authentication to the GitHub API and optionally to Qwen Code services.

### GitHub Authentication

You can authenticate with GitHub in two ways:

1. **Default `GITHUB_TOKEN`:** For simpler use cases, the action can use the
    default `GITHUB_TOKEN` provided by the workflow.
2. **Custom GitHub App (Recommended):** For the most secure and flexible
    authentication, we recommend creating a custom GitHub App.

For detailed setup instructions for both Qwen and GitHub authentication, go to the
[**Authentication documentation**](./docs/authentication.md).

## Extensions

The Qwen Code can be extended with additional functionality through extensions.
These extensions are installed from source from their GitHub repositories.

For detailed instructions on how to set up and configure extensions, go to the
[Extensions documentation](./docs/extensions.md).

## Best Practices

To ensure the security, reliability, and efficiency of your automated workflows, we strongly recommend following our best practices. These guidelines cover key areas such as repository security, workflow configuration, and monitoring.

Key recommendations include:

- **Securing Your Repository:** Implementing branch and tag protection, and restricting pull request approvers.
- **Monitoring and Auditing:** Regularly reviewing action logs and enabling OpenTelemetry for deeper insights into performance and behavior.

For a comprehensive guide on securing your repository and workflows, please refer to our [**Best Practices documentation**](./docs/best-practices.md).

## Customization

Create a [QWEN.md] file in the root of your repository to provide
project-specific context and instructions to [Qwen Code]. This is useful for defining
coding conventions, architectural patterns, or other guidelines the model should
follow for a given repository.

## Contributing

Contributions are welcome! Check out the Qwen Code
[**Contributing Guide**](./CONTRIBUTING.md) for more details on how to get
started.

[secrets]: https://docs.github.com/en/actions/security-guides/using-secrets-in-github-actions
[Qwen Code]: https://github.com/QwenLM/qwen-code
[DashScope]: https://dashscope.console.aliyun.com/apiKey
[variables]: https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables#creating-configuration-variables-for-a-repository
[GitHub CLI]: https://docs.github.com/en/github-cli/github-cli
[QWEN.md]: https://qwenlm.github.io/qwen-code-docs/en/users/configuration/settings/#context-files-hierarchical-instructional-context
