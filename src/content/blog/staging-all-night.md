---
title: "Staging doesn’t need to run all night"
date: 2026-11-15
description: "Napwake pauses idle workloads in staging, preview and dev clusters, and wakes them when someone uses them."
author: Tobi Okedeji
---

A team that works ten hours a day, five days a week, uses its staging cluster for 50 of the week's 168 hours. For the other 118, everything in it keeps running for nobody.

The usual fix is a schedule that scales things down at night and back up in the morning. That holds until someone works late or opens a preview on a Sunday. They find staging asleep, and their first request fails.

So I built Napwake. It's an open-source Kubernetes operator. You label the Deployments and StatefulSets it may manage. By default, when one has been idle for an hour, Napwake scales it to zero. When someone uses it again, Napwake wakes it. It never deletes a workload or its data.

A request is the usual way a workload wakes. While it's paused, Napwake's [doorman](https://docs.napwake.dev/concepts/wake-on-request/) takes its traffic and holds each request until a pod is ready, then passes it on. An API call waits up to two minutes by default. A browser gets a waking-up page that reloads into the app. This works for databases and other TCP services too. Your CI can also wake a workload, and so can a Prometheus query. With `autoResume` on, Napwake learns your team's hours and wakes things 15 minutes before they're needed.

You can see what it would save before you install anything.

```bash
brew install napwake/tap/kubectl-napwake
kubectl napwake scan
```

The scan only reads, with your kubeconfig. It installs nothing in the cluster, never reads Secrets, and keeps its report on your machine. It lists what's idle now and what that costs.

Napwake is for non-production clusters, not production. It's Apache 2.0, free, and will stay free.

If you try the scan, I'd like to hear what it gets wrong, in [GitHub Discussions](https://github.com/napwake/napwake/discussions) or an [issue](https://github.com/napwake/napwake/issues). If your team ends up running Napwake, add yourselves to [ADOPTERS.md](https://github.com/napwake/napwake/blob/main/ADOPTERS.md).

The code is at [github.com/napwake/napwake](https://github.com/napwake/napwake) and the docs are at [docs.napwake.dev](https://docs.napwake.dev).
