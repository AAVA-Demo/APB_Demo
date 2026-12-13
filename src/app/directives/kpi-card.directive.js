(function(){
'use strict';
angular.module('creditCardApp').directive('kpiCard',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="kpi-card"><h3>{{data.label}}</h3><div class="value">{{data.value | currency}}</div></div>'
};
});
})();