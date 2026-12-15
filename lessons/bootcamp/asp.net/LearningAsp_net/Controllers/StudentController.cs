using LearningAsp_net.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LearningAsp_net.Controllers
{
    [Route("api/[Controller]")]
    [ApiController]

    public class StudentController : Controller
    {
        private readonly AppDbContext _context;
        public StudentController(AppDbContext context)
        {
            _context = context;
        }
        [HttpGet]
        public async Task<IActionResult> GetStudents()
        {
            var students = await _context.Students
                .OrderBy(s => s.Name)
                .ToListAsync();

            return Ok(students);
        }

        public IActionResult AddStudent(Student student)
        {
            _context.Students.Add(student);
            _context.SaveChanges();
            return Ok("Student added successfully");
        }
    }
}
