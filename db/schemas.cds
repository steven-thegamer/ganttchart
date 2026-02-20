using { cuid } from '@sap/cds/common';

namespace db.schemas;

entity Projects : cuid {
    name : String;
    @UI.MultiLineText
    description : String;
    tasks : Composition of many Tasks on tasks.project = $self;
}

entity Tasks : cuid {
    project : Association to one Projects;
    name : String;
    @UI.MultiLineText
    description : String;
    startTime : Date;
    endTime : Date;
}