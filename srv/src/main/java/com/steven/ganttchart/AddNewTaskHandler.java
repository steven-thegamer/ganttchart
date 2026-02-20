package com.steven.ganttchart;

import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import com.sap.cds.services.handler.EventHandler;
import com.sap.cds.services.handler.annotations.On;
import com.sap.cds.services.handler.annotations.ServiceName;
import com.sap.cds.services.persistence.PersistenceService;

import cds.gen.mainservice.MainService_;
import cds.gen.mainservice.Projects;
import cds.gen.mainservice.ProjectsAddNewTaskContext;
import cds.gen.mainservice.Projects_;
import cds.gen.mainservice.Tasks;

@Component
@ServiceName(MainService_.CDS_NAME)
public class AddNewTaskHandler implements EventHandler {

    @Autowired
    PersistenceService db;
    AddNewTaskHandler(PersistenceService db){
        this.db = db;
    }

    @On(event = ProjectsAddNewTaskContext.CDS_NAME, entity = Projects_.CDS_NAME)
    public void onAddNewTask(ProjectsAddNewTaskContext context){
        Projects selectedProject = db.run(context.getCqn()).single(Projects.class);
        Tasks newTask = Tasks.create();
        newTask.setId(UUID.randomUUID().toString());
        newTask.setName(context.getTaskName());
        newTask.setProject(selectedProject);
        newTask.setDescription(context.getTaskDescription());
        newTask.setStartTime(context.getTaskStartDate());
        newTask.setEndTime(context.getTaskEndDate());
        context.setResult(newTask);
    }

}
