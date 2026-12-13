(function(){
'use strict';
angular.module('creditCardModule').controller('CardManagementController',['$scope','CardAggregatorFactory',function($scope,CardAggregatorFactory){
var vm=this;
vm.cards=[];
vm.loading=true;
vm.error=null;
function loadCards(){
vm.loading=true;
vm.error=null;
CardAggregatorFactory.aggregateCards().then(function(data){
vm.cards=data;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load credit cards. Please try again.';
vm.loading=false;
console.error('Card loading error:',error);
});
}
vm.refreshCards=function(){
loadCards();
};
loadCards();
}]);
})();