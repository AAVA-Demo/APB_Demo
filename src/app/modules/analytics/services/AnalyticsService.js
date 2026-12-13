(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['ApiGatewayService','$q',function(ApiGatewayService,$q){
var cache={};
this.getCategorySpending=function(period){
var deferred=$q.defer();
if(cache[period]){
deferred.resolve(cache[period]);
}else{
ApiGatewayService.get('/transactions/category-spending?period='+period).then(function(data){
cache[period]=data;
deferred.resolve(data);
},function(error){
var mockData={categories:[{categoryName:'Food & Dining',categoryId:'cat001',amount:1234.56,percentage:27.0,transactionCount:45,color:'#e74c3c'},{categoryName:'Fuel',categoryId:'cat002',amount:567.89,percentage:12.4,transactionCount:12,color:'#3498db'},{categoryName:'Shopping',categoryId:'cat003',amount:890.12,percentage:19.5,transactionCount:23,color:'#2ecc71'},{categoryName:'Travel',categoryId:'cat004',amount:456.78,percentage:10.0,transactionCount:8,color:'#f39c12'},{categoryName:'Entertainment',categoryId:'cat005',amount:345.67,percentage:7.6,transactionCount:15,color:'#9b59b6'},{categoryName:'Utilities',categoryId:'cat006',amount:234.56,percentage:5.1,transactionCount:6,color:'#1abc9c'},{categoryName:'Healthcare',categoryId:'cat007',amount:678.90,percentage:14.9,transactionCount:10,color:'#e67e22'},{categoryName:'Education',categoryId:'cat008',amount:123.45,percentage:2.7,transactionCount:3,color:'#34495e'},{categoryName:'Miscellaneous',categoryId:'cat009',amount:45.67,percentage:1.0,transactionCount:5,color:'#95a5a6'}],totalSpend:4567.89,period:period,lastUpdated:new Date()};
cache[period]=mockData;
deferred.resolve(mockData);
});
}
return deferred.promise;
};
}]);
})();