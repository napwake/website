// What's new in each release, in plain words, written for the changelog page from the CHANGELOG's own
// entries (src/content/CHANGELOG.md). `summary` is 2 to 4 lines; each highlight names the CHANGELOG entry
// it comes from by the start of its text (`entry`), and links to it on the page. `held` names entries, by
// the start of their text, that stay off the page while the latest release candidate makes them untrue.
export const NOTES = {
  '0.2.2': {
    summary: [
      '0.2.2 warns when a workload’s own operator undoes its pauses, and waits longer before each new one. It also fixes what testing 0.2.1 found.',
      'A request that reaches the doorman in the second a workload pauses is now held and served. After an upgrade, the two doormen no longer end up on the same node.',
      'To upgrade, see [Upgrading](https://docs.napwake.dev/operations/upgrading/).',
    ],
    highlights: [
      { title: 'Pauses an operator undoes', text: 'Napwake warns, names who set the replicas back, and waits longer before each new pause, up to 24 hours.', entry: 'A workload whose operator sets its replicas, such as mattermost-operator' },
      { title: 'No request lost mid-pause', text: 'A request in the second a workload pauses is held, and served once it wakes.', entry: 'A request that reached the doorman in the second' },
      { title: 'Doormen on two nodes', text: 'After an upgrade, the two doormen no longer end up on the same node.', entry: 'After an upgrade, both doormen could run on one node' },
      { title: 'GKE: a gone doorman skipped fast', text: 'The NEG forwarder tries the next doorman pod after a quarter of a second, not 5 seconds.', entry: 'The GKE NEG forwarder could hold' },
    ],
  },
  '0.2.1': {
    summary: [
      '0.2.1 fixes what the test cluster found running 0.2.0, and what an audit of Napwake’s events and caches turned up.',
      'A database pool that connects while its database wakes now keeps its connections. The operator’s default memory limit now covers about 10,000 workloads.',
      'To upgrade, see [Upgrading](https://docs.napwake.dev/operations/upgrading/). A dependency’s forecast relearns once after it, and acts again about two weeks later.',
    ],
    highlights: [
      { title: 'Connections made mid-wake stay', text: 'The doorman keeps them until the caller or the pod closes them. 0.2.0 closed them 5 minutes later.', entry: 'The doorman had two limits on a connection' },
      { title: 'Dependencies learn from dependents', text: 'A database’s forecast counts the hours its app is in use, and keeps acting.', entry: "A dependency's forecast now learns its dependents' use" },
      { title: 'Room for 10,000 workloads', text: 'The operator’s default memory limit is 1280Mi, from 512Mi.', entry: "The operator's default memory limit is 1280Mi" },
      { title: 'Install the plugin with krew', text: 'One command installs it, and krew keeps it current.', entry: 'The plugin is in krew-index' },
      { title: 'EKS Fargate', text: 'Scan and status know Fargate bills what pods request.', entry: 'On EKS Fargate' },
    ],
  },
  '0.2.0': {
    summary: [
      'Napwake pauses idle Kubernetes workloads in staging, preview and dev, and wakes them on the first request. It never deletes a workload or its data.',
      '0.2.0 is the first release as Napwake, and a fresh start after the 0.1.x experiments.',
      'From 0.2.0-rc.9, `helm upgrade` works in place. From Hybernate 0.1.x or its release candidates rc.1 to rc.7, uninstall, then install Napwake and opt your workloads in again.',
    ],
    highlights: [
      { title: 'Opt in with a label', text: 'On a Deployment, a StatefulSet or a whole namespace, with settings as annotations.', entry: 'Label opt-in' },
      { title: 'Wake on request', text: 'The doorman holds a request to a paused workload while it starts, at its own Service.', entry: 'Wake on request: a request to a paused workload' },
      { title: 'A waking page', text: 'Browsers see the address they opened and how long it has been starting.', entry: 'Waking-up page' },
      { title: 'Scan before you install', text: 'A read-only report on a cluster’s Deployments and StatefulSets, with nothing installed.', entry: '`kubectl napwake scan`: a read-only report' },
      { title: 'Freed, and saved', text: 'What a pause freed, apart from what it measurably took off the bill.', entry: 'Freed and saved' },
      { title: 'GitOps undoing a pause, reported', text: 'Argo CD, Flux, Fleet, kapp and Kluctl undoing a pause is reported with the fix.', entry: 'GitOps tools (Argo CD' },
    ],
  },
};
