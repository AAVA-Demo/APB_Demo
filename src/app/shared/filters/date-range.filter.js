(function(){
'use strict';
angular.module('creditCardApp').filter('dateRangeFilter',dateRangeFilter);
function dateRangeFilter(){
return function(transactions,dateRange){
if(!transactions||!dateRange||!dateRange.start||!dateRange.end)return transactions;
var start=new Date(dateRange.start);
var end=new Date(dateRange.end);
return transactions.filter(function(t){
var tDate=new Date(t.transactionDate);
return tDate>=start&&tDate<=end;
});
};
}
})();