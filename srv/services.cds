using { db.schemas } from '../db/schemas';

service MainService {
    entity Projects as projection on schemas.Projects actions {
        action addNewTask(taskName : String, taskDescription : String, taskStartDate : Date, taskEndDate : Date) returns Tasks;
    };
    entity Tasks as projection on schemas.Tasks;
}

service ProjectService {
    @odata.draft.enabled
    entity Projects as projection on schemas.Projects;
}