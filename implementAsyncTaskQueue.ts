class AsyncTaskQueue {
    private concurrencyLimit: number;
    private runningCount: number = 0;
    private queueStorage: (() => Promise<void>)[] = [];

    constructor(concurrency: number) {
        // Enforce a sensible minimum boundary condition
        this.concurrencyLimit = Math.max(1, concurrency);
    }

    /**
     * Add an async task to the queue and immediately attempt to execute it.
     * @param task A function that returns a Promise<void>
     */
    queue(task: () => Promise<void>): void {
        this.queueStorage.push(task);
        this.executeNext();
    }

    /**
     * An internal processing engine loop that executes tasks 
     * up to the maximum concurrency allowance.
     */
    private async executeNext(): Promise<void> {
        // Base Condition: Stop if we are maxed out, or if there is nothing left in the queue
        if (this.runningCount >= this.concurrencyLimit || this.queueStorage.length === 0) {
            return;
        }

        // Dequeue the first task (FIFO - First In, First Out behavior)
        const currentTask = this.queueStorage.shift();
        if (!currentTask) return;

        // Increment running count to reserve a concurrency slot
        this.runningCount++;

        try {
            // Wait for the task execution to fully complete or fail
            await currentTask();
        } catch (error) {
            // Log or pass error handlers depending on requirements
            console.error("Task failed execution inside queue context:", error);
        } finally {
            // ALWAYS clean up state in a finally block to avoid leaking deadlocks
            this.runningCount--;
            
            // Recursively trigger the queue loop to execute the next available backlog task
            this.executeNext();
        }

        // Optimization: Try to spin up another task concurrently if slots are still available
        this.executeNext();
    }
}