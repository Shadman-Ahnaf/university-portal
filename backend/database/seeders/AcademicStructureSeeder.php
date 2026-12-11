<?php

namespace Database\Seeders;

use App\Models\AcademicYear;
use App\Models\Department;
use App\Models\Program;
use App\Models\Semester;
use Illuminate\Database\Seeder;

class AcademicStructureSeeder extends Seeder
{
    public function run(): void
    {
        $departments = [
            [
                'name' => 'Computer Science & Engineering',
                'code' => 'CSE',
                'description' => 'Department of Computer Science and Engineering.',
                'program' => [
                    'name' => 'BSc in Computer Science & Engineering',
                    'code' => 'BCSE',
                ],
            ],
            [
                'name' => 'Electrical & Electronic Engineering',
                'code' => 'EEE',
                'description' => 'Department of Electrical and Electronic Engineering.',
                'program' => [
                    'name' => 'BSc in Electrical & Electronic Engineering',
                    'code' => 'BEEE',
                ],
            ],
            [
                'name' => 'Civil Engineering',
                'code' => 'CE',
                'description' => 'Department of Civil Engineering.',
                'program' => [
                    'name' => 'BSc in Civil Engineering',
                    'code' => 'BCE',
                ],
            ],
            [
                'name' => 'Business Administration',
                'code' => 'BBA',
                'description' => 'Department of Business Administration.',
                'program' => [
                    'name' => 'Bachelor of Business Administration',
                    'code' => 'BBA',
                ],
            ],
        ];

        foreach ($departments as $item) {
            $department = Department::updateOrCreate(
                ['code' => $item['code']],
                [
                    'name' => $item['name'],
                    'description' => $item['description'],
                    'is_active' => true,
                ]
            );

            Program::updateOrCreate(
                ['code' => $item['program']['code']],
                [
                    'department_id' => $department->id,
                    'name' => $item['program']['name'],
                    'degree_level' => 'Undergraduate',
                    'duration_semesters' => 12,
                    'total_credit_required' => 144,
                    'is_active' => true,
                ]
            );
        }

        $academicYear = AcademicYear::updateOrCreate(
            ['name' => '2026-2027'],
            [
                'start_date' => '2026-01-01',
                'end_date' => '2027-12-31',
                'is_current' => true,
            ]
        );

        Semester::updateOrCreate(
            [
                'academic_year_id' => $academicYear->id,
                'name' => 'Fall 2026',
            ],
            [
                'term_number' => 3,
                'start_date' => '2026-09-01',
                'end_date' => '2026-12-31',
                'registration_start_at' => '2026-08-01 00:00:00',
                'registration_end_at' => '2026-09-30 23:59:59',
                'result_publish_at' => '2027-01-15 00:00:00',
                'status' => 'active',
            ]
        );
    }
}
