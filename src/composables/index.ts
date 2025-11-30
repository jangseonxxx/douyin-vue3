import useClipboard from 'vue-clipboard3'
import { Toast } from '@kousum/semi-ui-vue';

export function useCopyContent() {
    const { toClipboard } = useClipboard()
    const CopyContent = async (content: string) => {
        await toClipboard(content)
        Toast.info({
            content: '复制成功',
            duration: 1,
            stack: true,
        });
    }
    return { CopyContent }

}