(function(){
'use strict';
angular.module('creditCardApp').directive('cardDetailView',[function(){
return{
restrict:'A',
scope:{card:'='},
templateUrl:'src/app/directives/card-detail-view.template.html'
};
}]);
})();