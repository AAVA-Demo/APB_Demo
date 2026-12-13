(function(){
'use strict';
angular.module('creditCardApp.cardManagement').directive('cardDetailsCard',[function(){
return{
restrict:'E',
scope:{card:'='},
templateUrl:'src/app/card-management/views/card-details-card-template.html',
link:function(scope,element,attrs){
scope.getUtilizationPercentage=function(){
if(!scope.card)return 0;
return((scope.card.creditLimit-scope.card.availableCredit)/scope.card.creditLimit*100).toFixed(1);
};
}
};
}]);
})();