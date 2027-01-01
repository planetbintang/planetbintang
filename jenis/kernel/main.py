# Jenis OS Kernel Module
# Main kernel simulation script

class JenisKernel:
    def __init__(self):
        self.version = "1.0.0"
        self.name = "Jenis-Kernel"
        self.modules = []
        self.processes = []
        self.memory_total = 8192  # MB
        self.memory_used = 0
        
    def boot(self):
        print(f"[KERNEL] {self.name} v{self.version} starting...")
        self.load_modules()
        self.init_memory_manager()
        self.init_process_scheduler()
        print("[KERNEL] Boot complete.")
        
    def load_modules(self):
        modules_list = [
            "core",
            "memory_manager",
            "process_scheduler",
            "filesystem",
            "device_driver",
            "network_stack",
            "security_module",
            "ui_compositor"
        ]
        for module in modules_list:
            self.modules.append(module)
            print(f"[KERNEL] Loaded module: {module}")
            
    def init_memory_manager(self):
        print(f"[MEMORY] Total: {self.memory_total}MB")
        self.memory_used = 512
        print(f"[MEMORY] Used: {self.memory_used}MB")
        
    def init_process_scheduler(self):
        print("[SCHEDULER] Initializing process scheduler...")
        
    def create_process(self, name):
        pid = len(self.processes) + 1
        self.processes.append({"pid": pid, "name": name})
        return pid
        
    def list_processes(self):
        return self.processes

if __name__ == "__main__":
    kernel = JenisKernel()
    kernel.boot()
