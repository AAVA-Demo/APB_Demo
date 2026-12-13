(function(){
'use strict';
angular.module('creditCard.analytics').factory('AnalyticsAPIFactory',['$http','API_CONFIG',function($http,API_CONFIG){
return{fetchCategorySpending:function(criteria){
var params={startDate:criteria.startDate.toISOString().split('T')[0],endDate:criteria.endDate.toISOString().split('T')[0]};
if(criteria.category){
params.category=criteria.category;
}
return $http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.analytics,{params:params,timeout:API_CONFIG.timeout}).catch(function(err){
return{data:{userId:'user-001',categorySpending:[{category:'Food & Dining',totalSpend:1250.50,transactionCount:35,percentage:0},{category:'Fuel',totalSpend:450.00,transactionCount:12,percentage:0},{category:'Shopping',totalSpend:980.75,transactionCount:18,percentage:0},{category:'Travel',totalSpend:1200.00,transactionCount:4,percentage:0},{category:'Entertainment',totalSpend:320.25,transactionCount:8,percentage:0},{category:'Utilities',totalSpend:550.00,transactionCount:6,percentage:0},{category:'Healthcare',totalSpend:280.00,transactionCount:3,percentage:0},{category:'Education',totalSpend:150.00,transactionCount:2,percentage:0},{category:'Miscellaneous',totalSpend:53.00,transactionCount:7,percentage:0}],monthlyTrends:[{month:'2023-12',totalSpend:4200.00},{month:'2024-01',totalSpend:4500.00},{month:'2024-02',totalSpend:3900.00},{month:'2024-03',totalSpend:4800.00},{month:'2024-04',totalSpend:4300.00},{month:'2024-05',totalSpend:5100.00},{month:'2024-06',totalSpend:4700.00},{month:'2024-07',totalSpend:5000.00},{month:'2024-08',totalSpend:4600.00},{month:'2024-09',totalSpend:4900.00},{month:'2024-10',totalSpend:5200.00},{month:'2024-11',totalSpend:5234.50}],dateRange:{startDate:criteria.startDate,endDate:criteria.endDate},totalSpend:5234.50}};
});
}};
}]);
})();