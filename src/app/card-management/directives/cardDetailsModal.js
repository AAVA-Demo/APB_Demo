(function(){
'use strict';
angular.module('cardManagementModule').controller('cardDetailsModalCtrl',['$uibModalInstance','card','analytics',function($uibModalInstance,card,analytics){
const modal=this;
modal.card=card;
modal.analytics=analytics;
modal.close=function(){$uibModalInstance.dismiss('cancel');};
}]);
})();