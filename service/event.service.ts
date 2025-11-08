import { Config } from '../config/config';
import Database from '../database/index.json';
import { Event } from '../types/index';

export class EventService {
    private eventDB: Event[];

    constructor(){
        this.eventDB = Database.events
    }

    async getEvents() {
        return this.eventDB;
    }
}

export const eventService = new EventService();

