(function(){
'use strict';
angular.module('creditCardApp')
.factory('CardComparisonFactory',[function(){
return{
compare:function(cards){
if(!cards||cards.length<2)return null;
const sorted=cards.slice().sort(function(a,b){
return b.creditLimit-a.creditLimit;
});
return{
highestLimit:sorted[0],
lowestUtilization:cards.slice().sort(function(a,b){
return a.utilizationPercentage-b.utilizationPercentage;
})[0],
highestSpend:cards.slice().sort(function(a,b){
return(b.outstandingAmount||0)-(a.outstandingAmount||0);
})[0]
};
}
};
}]);
})();