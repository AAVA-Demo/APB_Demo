angular.module('creditCardApp').factory('CategoryFactory', function() {
  var categories = {
    'Food & Dining': { name: 'Food & Dining', icon: 'fa-cutlery', color: '#FF6384', keywords: ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'] },
    'Fuel': { name: 'Fuel', icon: 'fa-car', color: '#36A2EB', keywords: ['fuel', 'gas', 'petrol', 'diesel', 'shell', 'bp'] },
    'Shopping': { name: 'Shopping', icon: 'fa-shopping-cart', color: '#FFCE56', keywords: ['amazon', 'walmart', 'shopping', 'store', 'mall', 'retail'] },
    'Travel': { name: 'Travel', icon: 'fa-plane', color: '#4BC0C0', keywords: ['airline', 'hotel', 'travel', 'booking', 'flight', 'uber', 'taxi'] },
    'Entertainment': { name: 'Entertainment', icon: 'fa-film', color: '#9966FF', keywords: ['movie', 'cinema', 'netflix', 'spotify', 'entertainment', 'theatre'] },
    'Utilities': { name: 'Utilities', icon: 'fa-bolt', color: '#FF9F40', keywords: ['electric', 'water', 'gas', 'utility', 'bill', 'internet', 'phone'] },
    'Healthcare': { name: 'Healthcare', icon: 'fa-heartbeat', color: '#FF6384', keywords: ['hospital', 'pharmacy', 'doctor', 'medical', 'health', 'clinic'] },
    'Education': { name: 'Education', icon: 'fa-graduation-cap', color: '#C9CBCF', keywords: ['school', 'university', 'education', 'course', 'tuition', 'books'] },
    'Miscellaneous': { name: 'Miscellaneous', icon: 'fa-ellipsis-h', color: '#B0BEC5', keywords: [] }
  };

  function classifyTransaction(transaction) {
    var merchant = (transaction.merchant || '').toLowerCase();
    var description = (transaction.description || '').toLowerCase();
    var text = merchant + ' ' + description;
    for (var catName in categories) {
      var cat = categories[catName];
      for (var i = 0; i < cat.keywords.length; i++) {
        if (text.indexOf(cat.keywords[i]) !== -1) {
          return catName;
        }
      }
    }
    return 'Miscellaneous';
  }

  return {
    classifyTransactions: function(transactions) {
      return transactions.map(function(txn) {
        var classified = angular.copy(txn);
        classified.category = txn.category || classifyTransaction(txn);
        return classified;
      });
    },
    getCategories: function() {
      return Object.keys(categories);
    },
    getCategoryMetadata: function(categoryName) {
      return categories[categoryName] || categories['Miscellaneous'];
    }
  };
});