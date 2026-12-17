import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Student } from '../../model/student-model';
import { students } from '../../model/student-data';
import { StudentCard } from '../student-card/student-card';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [StudentCard, RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students implements OnInit {

  private route = inject(ActivatedRoute);

  allStudents: Student[] = students;

  filteredStudents: Student[] = students;

  selectedDepartment = '';

  ngOnInit(): void {

    this.route.queryParamMap.subscribe(params => {

      this.selectedDepartment =
        (params.get('department') ?? '').toUpperCase();

      this.filteredStudents = this.selectedDepartment
        ? this.allStudents.filter(
            student => student.department === this.selectedDepartment
          )
        : this.allStudents;

    });

  }
}