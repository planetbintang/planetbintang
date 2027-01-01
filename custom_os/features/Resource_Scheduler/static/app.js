// JavaScript for Resource Scheduler
class ResourceSchedulerController {
    constructor() {
        this.featureName = "Resource Scheduler";
        this.enabled = false;
    }
    
    async toggle() {
        const response = await fetch(`/api/feature/${this.featureName}/toggle`, {
            method: 'POST'
        });
        const data = await response.json();
        this.enabled = data.enabled;
        return data;
    }
    
    async getStatus() {
        const response = await fetch(`/api/features/${this.featureName}`);
        return await response.json();
    }
}

export default new ResourceSchedulerController();
