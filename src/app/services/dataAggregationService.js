(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',[function(){
this.aggregateByCategory=function(transactions){
var grouped=_.groupBy(transactions,'category');
var result=[];
angular.forEach(grouped,function(txns,cat){
var total=_.sumBy(txns,'amount');
result.push({category:cat,totalAmount:total,transactionCount:txns.length});
});
return result;
};
this.aggregateByMonth=function(transactions){
var grouped=_.groupBy(transactions,function(t){return t.date.substring(0,7);});
var result=[];
angular.forEach(grouped,function(txns,month){
var total=_.sumBy(txns,'amount');
result.push({month:month,totalSpend:total});
});
return _.orderBy(result,'month');
};
}]);
})();