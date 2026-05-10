exports.getTasks = (req, res) => {
    res.json([
        { id: 1, task: "Learn Docker" },
        { id: 2, task: "Learn CI/CD" }
    ]);
};