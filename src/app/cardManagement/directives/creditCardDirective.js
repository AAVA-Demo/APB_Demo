(function() {
'use strict';
angular.module('cardManagementModule').directive('creditCard', [function() {
return {
restrict: 'E',
scope: {
card: '='
},
templateUrl: 'src/app/cardManagement/views/card-detail-template.html'
};
}]);
})();