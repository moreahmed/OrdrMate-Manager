import api from "../../utils/api";

export default class OnlineEvent {

    private static instance = new OnlineEvent();

    public isOnline = navigator.onLine;

    public ready: Promise<void>;
    private resolveReady!: () => void;

    private onlineSubscribers: CallableFunction[] = [];

    private constructor() {
        this.ready = new Promise<void>((resolve) => {
            this.resolveReady = resolve;
        });

        this.serverHealthCheck();

        window.addEventListener("online", () => this.updateOnlineStatus(true));
        window.addEventListener("offline", () => this.updateOnlineStatus(false));
    }


    static getInstance() {
        return OnlineEvent.instance;
    }


    subscribe(callback: CallableFunction) {
        this.onlineSubscribers.push(callback);
    }

    private notifySubscribers() {
        this.onlineSubscribers.forEach(cb => cb(this.isOnline));
    }


    private updateOnlineStatus(online: boolean) {
        if (this.isOnline === online) return;

        if (online) {
            this.serverHealthCheck();
        } else {
            this.isOnline = false;
            this.notifySubscribers();
        }
    }


    private serverHealthCheck() {
        api.get("/health")
            .then(() => {
                this.isOnline = true;
                this.notifySubscribers();
            })
            .catch(() => {
                this.isOnline = false;
                this.notifySubscribers();
            })
            .finally(() => {
                this.resolveReady();
            });
    }
}
