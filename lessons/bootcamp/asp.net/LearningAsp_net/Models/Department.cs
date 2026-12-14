using System.ComponentModel.DataAnnotations;

namespace LearningAsp_net.Models
{
    public class Department
    {
            [Key]
            public int Id { get; set; }
            public string DepartmentName { get; set; }
            public string Position { get; set; }
            public int DepartmentID { get; set; }
    }
}

