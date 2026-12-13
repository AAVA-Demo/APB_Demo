(function(){
'use strict';
angular.module('creditCardApp').factory('cardComparisonService',[function(){
function compareAndFilter(cards,criteria){
var filtered=cards.slice();
if(criteria.cardType){
filtered=filtered.filter(function(c){return c.cardType===criteria.cardType;});
}
if(criteria.status){
filtered=filtered.filter(function(c){return c.status===criteria.status;});
}
if(criteria.sortBy){
filtered.sort(function(a,b){
if(criteria.sortBy==='monthlySpend'){
return criteria.sortOrder==='asc'?a.monthlySpend-b.monthlySpend:b.monthlySpend-a.monthlySpend;
}else if(criteria.sortBy==='utilizationRate'){
return criteria.sortOrder==='asc'?parseFloat(a.utilizationRate)-parseFloat(b.utilizationRate):parseFloat(b.utilizationRate)-parseFloat(a.utilizationRate);
}
return 0;
});
}
return filtered;
}
return{compareAndFilter:compareAndFilter};
}]);
})();