(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['$q','TransactionDataFactory','CategoryService',function($q,TransactionDataFactory,CategoryService){
this.getCategoryWiseSpending=function(dateRange){
var deferred=$q.defer();
TransactionDataFactory.getTransactions(dateRange).then(function(transactions){
var categoryMap={};
transactions.forEach(function(txn){
var cat=CategoryService.categorizeTransaction(txn);
if(!categoryMap[cat]){categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0};}
categoryMap[cat].totalAmount+=txn.amount||0;
categoryMap[cat].transactionCount++;
});
var total=Object.values(categoryMap).reduce(function(sum,c){return sum+c.totalAmount;},0);
var result=Object.values(categoryMap).map(function(c){
c.percentage=total>0?(c.totalAmount/total*100):0;
return c;
});
deferred.resolve(result);
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
this.getMonthlyTrends=function(months){
var deferred=$q.defer();
var promises=[];
for(var i=0;i<months;i++){
var d=new Date();
d.setMonth(d.getMonth()-i);
var start=new Date(d.getFullYear(),d.getMonth(),1);
var end=new Date(d.getFullYear(),d.getMonth()+1,0);
promises.push(this.getCategoryWiseSpending({from:start,to:end}).then((function(m,y){
return function(catData){
var total=catData.reduce(function(sum,c){return sum+c.totalAmount;},0);
return{month:m,year:y,totalSpend:total,categoryBreakdown:catData};
};
})(d.toLocaleString('default',{month:'short'}),d.getFullYear()));
}
$q.all(promises).then(function(trends){
deferred.resolve(trends.reverse());
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();