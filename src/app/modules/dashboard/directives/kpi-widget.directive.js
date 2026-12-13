(function(){
'use strict';
angular.module('creditCard.dashboard').directive('kpiWidget',[function(){
return{
restrict:'E',
scope:{title:'@',value:'@',icon:'@'},
template:'<div class="kpi-card"><div class="kpi-title">{{title}}</div><div class="kpi-value">{{value}}</div></div>'
};
}]);
})();