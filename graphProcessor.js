function processGraph(edges) {

    const invalid_entries = [];
    const duplicate_edges = [];

    const graph = {};
    const indegree = {};

    const seen = new Set();

    const regex = /^[A-Z]->[A-Z]$/;

    for (let edge of edges) {

        edge = edge.trim();

        if (!regex.test(edge) || edge[0] === edge[3]) {
            invalid_entries.push(edge);
            continue;
        }

        if (seen.has(edge)) {
            if (!duplicate_edges.includes(edge))
                duplicate_edges.push(edge);
            continue;
        }

        seen.add(edge);

        const parent = edge[0];
        const child = edge[3];

        if (!graph[parent]) graph[parent] = [];
        graph[parent].push(child);

        indegree[child] = (indegree[child] || 0) + 1;

        if (!(parent in indegree))
            indegree[parent] = indegree[parent] || 0;
    }

    const roots = [];

    for (const node in indegree) {
        if (indegree[node] === 0)
            roots.push(node);
    }

    function buildTree(node) {
        const obj = {};
        const children = graph[node] || [];

        for (const child of children) {
            obj[child] = buildTree(child);
        }

        return obj;
    }

    function depth(node) {
        const children = graph[node] || [];

        if (children.length === 0)
            return 1;

        let best = 0;

        for (const child of children) {
            best = Math.max(best, depth(child));
        }

        return best + 1;
    }

    const hierarchies = [];

    let total_trees = 0;
    let largest_tree_root = "";
    let largest_depth = 0;

    for (const root of roots) {

        const d = depth(root);

        hierarchies.push({
            root,
            tree: {
                [root]: buildTree(root)
            },
            depth: d
        });

        total_trees++;

        if (
            d > largest_depth ||
            (d === largest_depth && root < largest_tree_root)
        ) {
            largest_depth = d;
            largest_tree_root = root;
        }
    }

    return {
        hierarchies,
        invalid_entries,
        duplicate_edges,
        summary: {
            total_trees,
            total_cycles: 0,
            largest_tree_root
        }
    };
}

module.exports = processGraph;