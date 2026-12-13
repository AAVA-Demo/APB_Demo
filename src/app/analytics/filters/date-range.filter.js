(function(){
'use strict';
angular.module('analyticsModule').filter('dateRangeFilter',['$filter',function($filter){
return function(transactions,startDate,endDate){
if(!transactions||!startDate||!endDate)return transactions;
const start=new Date(startDate);
const end=new Date(endDate);
return transactions.filter(function(t){
const tDate=new Date(t.transactionDate);
return tDate>=start&&tDate<=end;
});
};
}]);
})();