(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['$http','$q',function($http,$q){
const API_BASE='/api/analytics';
this.getSpendingAnalytics=function(filters){
const deferred=$q.defer();
let url=API_BASE+'/spending?';
if(filters){
if(filters.startDate)url+='&startDate='+filters.startDate;
if(filters.endDate)url+='&endDate='+filters.endDate;
if(filters.cardId)url+='&cardId='+filters.cardId;
}
$http.get(url).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getMockAnalytics=function(){
return{
monthlyTrends:[
{month:'2024-01',totalSpend:25000},
{month:'2024-02',totalSpend:28000},
{month:'2024-03',totalSpend:22000},
{month:'2024-04',totalSpend:30000},
{month:'2024-05',totalSpend:27000},
{month:'2024-06',totalSpend:32000},
{month:'2024-07',totalSpend:29000},
{month:'2024-08',totalSpend:31000},
{month:'2024-09',totalSpend:26000},
{month:'2024-10',totalSpend:28000},
{month:'2024-11',totalSpend:30000},
{month:'2024-12',totalSpend:26000}
],
categorySpending:[
{category:'Food & Dining',amount:8500},
{category:'Fuel',amount:5200},
{category:'Shopping',amount:12000},
{category:'Travel',amount:18000},
{category:'Entertainment',amount:3500},
{category:'Utilities',amount:4200},
{category:'Healthcare',amount:6000},
{category:'Education',amount:4500},
{category:'Miscellaneous',amount:2100}
],
cardWiseSpending:[
{cardId:'C001',cardNumber:'**** 1234',totalSpend:22000,categoryBreakdown:[{category:'Food & Dining',amount:4500},{category:'Fuel',amount:3200},{category:'Shopping',amount:5000},{category:'Entertainment',amount:2000},{category:'Education',amount:3000},{category:'Miscellaneous',amount:1300}]},
{cardId:'C002',cardNumber:'**** 5678',totalSpend:18000,categoryBreakdown:[{category:'Food & Dining',amount:2000},{category:'Shopping',amount:4000},{category:'Utilities',amount:3000},{category:'Healthcare',amount:3000},{category:'Miscellaneous',amount:800}]},
{cardId:'C003',cardNumber:'**** 9012',totalSpend:24000,categoryBreakdown:[{category:'Food & Dining',amount:2000},{category:'Fuel',amount:2000},{category:'Shopping',amount:3000},{category:'Travel',amount:15000},{category:'Entertainment',amount:1500},{category:'Healthcare',amount:3000}]}
]
};
};
}]);
})();