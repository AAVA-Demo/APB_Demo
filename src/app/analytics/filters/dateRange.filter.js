(function(){
'use strict';
angular.module('spendingAnalytics').filter('dateRangeFilter',[function(){
return function(monthlyTrends,dateRange){
if(!dateRange||!dateRange.start||!dateRange.end)return monthlyTrends;
var start=new Date(dateRange.start);
var end=new Date(dateRange.end);
return monthlyTrends.filter(function(trend){
var trendDate=new Date(trend.month+'-01');
return trendDate>=start&&trendDate<=end;
});
};
}]);
})();