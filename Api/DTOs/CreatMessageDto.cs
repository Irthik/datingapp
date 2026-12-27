using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Api.DTOs
{
    public class CreatMessageDto
    {
        public required string RecipientId { get; set; }
        public required string Content { get; set; }
    }
}