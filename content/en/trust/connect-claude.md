---
title: Connect Claude to WINGMAN
short: Connect Claude to WINGMAN
slug_id: connect-claude
weight: 12
summary: Add WINGMAN as a connector in Claude in six steps, so you can ask about your risks, controls, tasks and documents, and update them, from a chat. It takes about two minutes.
ask:
- Help with connecting Claude to our workspace
- How to connect another assistant, such as ChatGPT
- Which access level you would recommend for our team
- The full list of MCP tools
next:
  ask: A walk-through of WINGMAN connected to Claude, on a fictional organisation
---

## Before you start

You need a WINGMAN account and a Claude account at claude.ai. The connector address is the same for every WINGMAN customer; you choose your own workspace in step 5.

```
https://app.wingman.peakdefence.com/mcp
```

## 1. Open Plugins and add a custom connector

In Claude, open **Plugins** in the left sidebar. Click **Add** in the top right and choose **Add custom connector**.

{{< shot src="guides/connect-claude/1-add.webp" w="1400" h="392" alt="Claude Plugins page with the Add menu open and Add custom connector highlighted" >}}

## 2. Name it and paste the address

Type a name you will recognise, for example `Wingman`. In the second field paste the connector address and click **Continue**.

{{< shot src="guides/connect-claude/2-url.webp" w="1040" h="806" narrow="true" alt="Add custom connector dialog with the name Wingman and the connector address filled in" >}}

## 3. Keep the detected settings and click Add

Claude reads the right settings from WINGMAN and marks them **Detected**: **Sign in now** and **Register automatically**. Leave them as they are, scroll down and click **Add**.

{{< shot src="guides/connect-claude/3-auth.webp" w="1040" h="1812" narrow="true" alt="Authentication settings with Sign in now and Register automatically selected, and the Add button" >}}

## 4. Sign in to WINGMAN

A PeakDefence Console sign-in page opens. Sign in the same way you normally sign in to WINGMAN: username and password, **Google** or **Microsoft**.

{{< shot src="guides/connect-claude/4-signin.webp" w="840" h="1180" narrow="true" alt="PeakDefence Console sign-in page with username, password, Google and Microsoft options" >}}

## 5. Choose what Claude may do, then authorize

Pick an access level and the workspace Claude should work in, then click **Authorize**.

- **Read only.** Claude can view your WINGMAN data.
- **Read & write.** Claude can also create and update.
- **Full access.** Claude can also delete.

Claude never gets more rights than your own WINGMAN user has. If you are unsure, start with Read only; you can connect again later with a wider level.

{{< shot src="guides/connect-claude/5-consent.webp" w="844" h="1840" narrow="true" alt="Consent page asking for access level and workspace, with Authorize and Cancel buttons" >}}

## 6. Check that it is connected

You are sent back to Claude and see a **Connected** message. WINGMAN is now listed under **Your plugins**. Start a new chat and try: `Show me our open risks in Wingman`.

{{< shot src="guides/connect-claude/6-done.webp" w="1400" h="588" alt="Claude Plugins page listing Wingman as a custom connector under Your plugins" >}}

## If something looks off

- **Sign-in expired.** Open **Plugins** and click **Reconnect** next to WINGMAN. You sign in and authorize again.
- **Wrong workspace or access level.** Click **⋯** next to WINGMAN, choose **Disconnect**, then connect again and pick differently in step 5.
- **Remove the connector.** Click **⋯** next to WINGMAN and choose **Remove**.
- **No "Add custom connector".** Your Claude workspace may limit who can add connectors. Ask your Claude administrator to add it with the address above.

The screenshots are from claude.ai in a browser. The connector name, workspace and account shown are examples. What the assistant can do once connected is described in [Works with your AI assistant]({{< relref "ai-assistants" >}}), and how to ask for it in [Working in WINGMAN from Claude]({{< relref "work-with-claude" >}}).
