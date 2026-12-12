(function(){
'use strict';
angular.module('app.cardManagement').directive('cardDetails',[function(){
return{
restrict:'E',
scope:{card:'=',selected:'=',onSelect:'&'},
templateUrl:'src/app/card-management/views/card-details-template.html',
link:function(scope,element,attrs){
scope.selectCard=function(){
scope.onSelect({card:scope.card});
};
scope.getUtilizationClass=function(){
var util=parseFloat(scope.card.utilization);
if(util>=75)return 'danger';
if(util>=50)return 'warning';
return '';
};
}
};
}]);
})();