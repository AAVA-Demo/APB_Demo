(function(){
'use strict';
angular.module('app.cardManagement').controller('CardListController',['$scope','CardDetailsService',function($scope,CardDetailsService){
const vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
CardDetailsService.getUserCards().then(function(cards){
vm.cards=cards;
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load cards.';
vm.loading=false;
$scope.$apply();
});
}]);
})();