function mostrarDica(index) {
      const explicacoes = document.querySelectorAll('.explicacao');
      const item = explicacoes[index];
      
      // fecha todas as outras antes de abrir uma
      explicacoes.forEach((exp, i) => {
        if (i !== index) exp.style.display = 'none';
      });

      // alterna o estado (abrir/fechar)
      if (item.style.display === 'block') {
        item.style.display = 'none';
      } else {
        item.style.display = 'block';
      }
    }