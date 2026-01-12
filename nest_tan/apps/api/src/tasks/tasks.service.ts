import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './entities/task.entity';

@Injectable()
export class TasksService {
  private tasks:Task[] = [

    {
      id: '1',
      title: 'Sample Task',
      description: 'This is a sample task description.',
      status: 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },

    {
      id: '2',
      title: 'Another Task',
      description: 'This is another task description.',
      status: 'in-progress',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '3',
      title: 'Yet Another Task',
      description: 'This is yet another task description.',
      status: 'done',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '4',
      title: 'Task 4',
      description: 'This is task 4 description.',
      status: 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '5',
      title: 'Task 5',
      description: 'This is task 5 description.',
      status: 'in-progress',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '6',
      title: 'Task 6',
      description: 'This is task 6 description.',
      status: 'done',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '7',
      title: 'Task 7',
      description: 'This is task 7 description.',
      status: 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '8',
      title: 'Task 8',
      description: 'This is task 8 description.',
      status: 'in-progress',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '9',
      title: 'Task 9',
      description: 'This is task 9 description.',
      status: 'done',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: '10',
      title: 'Task 10',
      description: 'This is task 10 description.',
      status: 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
  create(createTaskDto: CreateTaskDto) {
    const newTask: Task = {
      id: (this.tasks.length + 1).toString(),
      title: createTaskDto.title,
      description: createTaskDto.description,
      status: createTaskDto.status || 'todo',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.tasks.push(newTask);
    return newTask;
    
  }

  findAll(status?: string, search?: string) {
    let result = this.tasks;
    if(status && status!=='all'){
      result = result.filter(task=>task.status===status)
    }
    if(search){
      result = result.filter(task=>task.title.toLowerCase().includes(search.toLowerCase()) || task.description.toLowerCase().includes(search.toLowerCase()))
    }
    return result;
  }

  findOne(id: string) {
    return this.tasks.find(task=>task.id===id);
    
  }

  update(id: string, updateTaskDto: UpdateTaskDto) {
    const task = this.tasks.find(task=>task.id===id);
    if(!task){
      return null;
    }
    task.title = updateTaskDto.title || task.title;
    task.description = updateTaskDto.description || task.description;
    task.status = updateTaskDto.status || task.status;
    task.updatedAt = new Date().toISOString();
    return task;
    
  
  }

  remove(id: String) {

    const index = this.tasks.findIndex(task=>task.id===id);
    if(index===-1){
      return null;
    }
    const deletedTask = this.tasks[index];
    this.tasks.splice(index,1);
    return deletedTask;
  }
}
