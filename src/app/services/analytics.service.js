(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['CategoryService','$q',function($categoryService,$q){
var service=this;
service.calculateCategoryWiseSpending=function(transactions){
var deferred=$q.defer();
try{
if(!transactions||!Array.isArray(transactions)){
deferred.reject('Invalid transactions data');
return deferred.promise;
}
var categoryMap={};
var total=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={categoryName:cat,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[cat].totalAmount+=txn.amount;
categoryMap[cat].transactionCount++;
total+=txn.amount;
});
var summaries=Object.keys(categoryMap).map(function(key){
var summary=categoryMap[key];
summary.percentage=total>0?(summary.totalAmount/total)*100:0;
return summary;
});
deferred.resolve(summaries);
}catch(error){
deferred.reject(error);
}
return deferred.promise;
};
service.calculateMonthlyTrends=function(transactions){
var deferred=$q.defer();
try{
if(!transactions||!Array.isArray(transactions)){
deferred.reject('Invalid transactions data');
return deferred.promise;
}
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var key=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[key]){
monthMap[key]={month:date.toLocaleString('default',{month:'short'}),year:date.getFullYear(),totalSpend:0,categoryBreakdown:[]};
}
monthMap[key].totalSpend+=txn.amount;
});
var trends=Object.keys(monthMap).map(function(key){
return monthMap[key];
}).sort(function(a,b){
return(a.year-b.year)||(parseInt(a.month)-parseInt(b.month));
});
deferred.resolve(trends);
}catch(error){
deferred.reject(error);
}
return deferred.promise;
};
}]);
})();