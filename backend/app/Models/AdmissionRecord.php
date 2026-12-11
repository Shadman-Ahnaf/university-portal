<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AdmissionRecord extends Model
{
    protected $fillable = [
        'applicant_name',
        'applicant_email',
        'phone',
        'program_id',
        'application_number',
        'application_date',
        'academic_year_id',
        'status',
        'reviewed_by',
        'remarks',
    ];
    public function applicantUser(): BelongsTo
{
    return $this->belongsTo(User::class, 'applicant_email', 'email');
}
    protected function casts(): array
    {
        return [
            'application_date' => 'date',
        ];
    }

    public function program(): BelongsTo
    {
        return $this->belongsTo(Program::class);
    }

    public function academicYear(): BelongsTo
    {
        return $this->belongsTo(AcademicYear::class);
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }
}