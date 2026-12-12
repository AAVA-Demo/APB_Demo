(function(){
'use strict';
angular.module('creditCardApp').filter('cardFilter',[function(){
return function(cards,criteria){
if(!criteria){return cards;}
var filtered=cards;
if(criteria.sortBy==='balance'){
filtered=filtered.sort(function(a,b){return(b.currentBalance||0)-(a.currentBalance||0);});
}
if(criteria.sortBy==='spend'){
filtered=filtered.sort(function(a,b){return(b.monthlySpend||0)-(a.monthlySpend||0);});
}
return filtered;
};
}]);
})();