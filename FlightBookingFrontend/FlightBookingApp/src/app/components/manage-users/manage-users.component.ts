import { Component, OnInit } from '@angular/core';
import { userService } from '../../services/user-service';
import { response } from 'express';
import { error } from 'console';

@Component({
  selector: 'app-manage-users',
  standalone: false,
  templateUrl: './manage-users.component.html',
  styleUrl: './manage-users.component.css'
})
export class ManageUsersComponent implements OnInit{
  page: number = 1;
  users: any[] = [];
  searchText: string = '';

  constructor(private userService: userService) { }
  ngOnInit(): void {
    this.userService.getAllUsers().subscribe(response => 
    {
      this.users = response;
    },
    error => 
    {
      console.error(error);
    }
    )
  }



}
