(function(){
'use strict';
angular.module('analyticsModule').filter('dateRangeFilter',dateRangeFilter);
function dateRangeFilter(){
return function(items,startDate,endDate){
if(!startDate||!endDate)return items;
var start=new Date(startDate);
var end=new Date(endDate);
return items.filter(function(item){
var itemDate=new Date(item.transactionDate);
return itemDate>=start&&itemDate<=end;
});
};
}
})();