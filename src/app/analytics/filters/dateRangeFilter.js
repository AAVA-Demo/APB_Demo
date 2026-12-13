(function(){
'use strict';
angular.module('creditCardApp').filter('dateRange',[function(){
return function(transactions,startDate,endDate){
if(!transactions||!startDate||!endDate){
return transactions;
}
return transactions.filter(function(txn){
const txnDate=new Date(txn.transactionDate);
return txnDate>=startDate&&txnDate<=endDate;
});
};
}]);
})();