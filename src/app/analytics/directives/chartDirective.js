(function(){
'use strict';
angular.module('analyticsModule').directive('categoryChart',[function(){
return{restrict:'E',scope:{data:'='},template:'<canvas id="categoryChart" width="400" height="200"></canvas>',link:function(scope,element){
let chartInstance=null;
function renderChart(data){
const canvas=element.find('canvas')[0];
const ctx=canvas.getContext('2d');
if(chartInstance){chartInstance.destroy();}
const labels=data.map(d=>d.category);
const values=data.map(d=>d.totalSpend);
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#C9CBCF','#4D5360','#8BC34A'];
chartInstance=new Chart(ctx,{type:'pie',data:{labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:false,onClick:(evt,item)=>{if(item.length>0){const index=item[0]._index;const category=labels[index];scope.$apply(()=>{scope.$emit('categoryClicked',category);});}}}});
}
scope.$on('chartDataUpdated',(event,data)=>{if(data&&data.length>0){renderChart(data);}});
scope.$watch('data',(newData)=>{if(newData&&newData.length>0){renderChart(newData);}});
scope.$on('$destroy',()=>{if(chartInstance){chartInstance.destroy();}});
}};
}]);
})();