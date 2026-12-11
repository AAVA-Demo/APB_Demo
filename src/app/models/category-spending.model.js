(function(){
'use strict';
class CategorySpending{
constructor(){
this.category='';
this.totalAmount=0;
this.transactionCount=0;
this.percentage=0;
}
}
angular.module('creditCardApp').value('CategorySpending',CategorySpending);
})();