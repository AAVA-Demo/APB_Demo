(function(){
'use strict';
angular.module('creditCardApp').factory('ChartConfigFactory',[function(){
return{
getLineChartConfig:function(){
return{
type:'line',
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true}}]},
tooltips:{enabled:true,mode:'index',intersect:false}
}
};
},
getPieChartConfig:function(){
return{
type:'pie',
options:{
responsive:true,
maintainAspectRatio:false,
legend:{position:'right'},
tooltips:{enabled:true,callbacks:{label:function(tooltipItem,data){
const label=data.labels[tooltipItem.index]||'';
const value=data.datasets[0].data[tooltipItem.index]||0;
return `${label}: $${value.toFixed(2)}`;
}}}
}
};
}
};
}]);
})();