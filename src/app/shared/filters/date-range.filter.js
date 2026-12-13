(function(){
'use strict';
angular.module('creditCardApp').filter('dateRange',function(){
return function(transactions,months){
if(!transactions||!months)return transactions;
const cutoffDate=new Date();
cutoffDate.setMonth(cutoffDate.getMonth()-months);
return transactions.filter(function(t){
return new Date(t.transactionDate)>=cutoffDate;
});
};
});
})();