(function(){
'use strict';
angular.module('cardTrackingModule').service('CardManagementService',['CardDataFactory','$q',function(CardDataFactory,$q){
this.getAllCards=function(){
return CardDataFactory.getCards();
};
}]);
})();