(function(){
'use strict';
angular.module('creditCardModule').directive('cardDetails',[function(){
return{
restrict:'E',
scope:{card:'='},
templateUrl:'src/app/modules/credit-card/views/card-details-template.html',
link:function(scope,element,attrs){
scope.getStatusClass=function(){
if(!scope.card)return '';
if(scope.card.status==='active')return 'label-success';
if(scope.card.status==='blocked')return 'label-danger';
if(scope.card.status==='expired')return 'label-warning';
return 'label-default';
};
}
};
}]);
})();